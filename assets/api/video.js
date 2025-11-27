// 视频相关的API方法

/**
 * 通过WebSocket发送视频数据的工具类
 */
class VideoWebSocketSender {
  constructor(websocket) {
    this.ws = websocket;
    this.chunkSize = 64 * 1024; // 64KB 每块
  }

  /**
   * 发送视频文件
   * @param {Blob} videoBlob - 视频文件blob
   * @param {string} filename - 文件名
   * @param {Function} onProgress - 进度回调函数
   * @returns {Promise<boolean>} 发送是否成功
   */
  async sendVideoFile(videoBlob, filename, onProgress = null) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error('WebSocket未连接，无法发送视频数据');
      return false;
    }

    try {
      // 1. 发送视频开始标记
      this.ws.send(JSON.stringify({
        event: 'VIDEO_START',
        data: {
          filename: filename,
          type: videoBlob.type,
          size: videoBlob.size
        }
      }));

      // 2. 分块发送视频数据
      const totalChunks = Math.ceil(videoBlob.size / this.chunkSize);
      
      for (let i = 0; i < totalChunks; i++) {
        const start = i * this.chunkSize;
        const end = Math.min(start + this.chunkSize, videoBlob.size);
        const chunk = videoBlob.slice(start, end);
        
        // 将chunk转换为ArrayBuffer
        const arrayBuffer = await chunk.arrayBuffer();
        
        // 发送视频数据块
        this.ws.send(arrayBuffer);
        
        // 发送进度信息
        this.ws.send(JSON.stringify({
          event: 'VIDEO_PROGRESS',
          data: {
            chunk: i + 1,
            total: totalChunks,
            progress: Math.round(((i + 1) / totalChunks) * 100)
          }
        }));
        
        // 调用进度回调
        if (onProgress) {
          onProgress(Math.round(((i + 1) / totalChunks) * 100));
        }
        
        // 添加小延迟避免阻塞
        await new Promise(resolve => setTimeout(resolve, 10));
      }

      // 3. 发送视频结束标记
      this.ws.send(JSON.stringify({
        event: 'VIDEO_END',
        data: {
          filename: filename,
          totalChunks: totalChunks
        }
      }));

      console.log('视频数据发送完成');
      return true;
    } catch (error) {
      console.error('发送视频数据失败:', error);
      return false;
    }
  }

  /**
   * 发送视频流数据
   * @param {MediaStream} mediaStream - 媒体流
   * @param {Object} options - 配置选项
   * @returns {MediaRecorder|null} MediaRecorder实例
   */
  sendVideoStream(mediaStream, options = {}) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error('WebSocket未连接，无法发送视频流');
      return null;
    }

    const defaultOptions = {
      mimeType: 'video/webm;codecs=vp8,opus',
      videoBitsPerSecond: 1000000, // 1Mbps
      timeslice: 1000 // 1秒一个块
    };

    const config = { ...defaultOptions, ...options };

    // 创建MediaRecorder用于实时录制
    const videoRecorder = new MediaRecorder(mediaStream, {
      mimeType: config.mimeType,
      videoBitsPerSecond: config.videoBitsPerSecond
    });

    videoRecorder.ondataavailable = async (event) => {
      if (event.data.size > 0 && this.ws.readyState === WebSocket.OPEN) {
        try {
          // 发送视频数据块
          const arrayBuffer = await event.data.arrayBuffer();
          this.ws.send(arrayBuffer);
          
          // 发送视频流标记
          this.ws.send(JSON.stringify({
            event: 'VIDEO_STREAM_CHUNK',
            data: {
              size: event.data.size,
              timestamp: Date.now()
            }
          }));
        } catch (error) {
          console.error('发送视频流数据失败:', error);
        }
      }
    };

    // 开始录制
    videoRecorder.start(config.timeslice);
    
    return videoRecorder;
  }

  /**
   * 发送视频帧数据（适用于实时视频分析）
   * @param {ImageData|CanvasImageSource} frameData - 视频帧数据
   * @param {Object} metadata - 帧元数据
   */
  sendVideoFrame(frameData, metadata = {}) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return false;
    }

    try {
      // 将帧数据转换为ArrayBuffer
      let arrayBuffer;
      
      if (frameData instanceof ImageData) {
        // 如果是ImageData，转换为ArrayBuffer
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = frameData.width;
        canvas.height = frameData.height;
        ctx.putImageData(frameData, 0, 0);
        
        canvas.toBlob((blob) => {
          blob.arrayBuffer().then(buffer => {
            this.ws.send(buffer);
            this.ws.send(JSON.stringify({
              event: 'VIDEO_FRAME',
              data: {
                width: frameData.width,
                height: frameData.height,
                timestamp: Date.now(),
                ...metadata
              }
            }));
          });
        }, 'image/jpeg', 0.8);
      } else {
        // 如果是CanvasImageSource，直接转换
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = frameData.width || frameData.videoWidth;
        canvas.height = frameData.height || frameData.videoHeight;
        ctx.drawImage(frameData, 0, 0);
        
        canvas.toBlob((blob) => {
          blob.arrayBuffer().then(buffer => {
            this.ws.send(buffer);
            this.ws.send(JSON.stringify({
              event: 'VIDEO_FRAME',
              data: {
                width: canvas.width,
                height: canvas.height,
                timestamp: Date.now(),
                ...metadata
              }
            }));
          });
        }, 'image/jpeg', 0.8);
      }
      
      return true;
    } catch (error) {
      console.error('发送视频帧失败:', error);
      return false;
    }
  }
}

/**
 * 视频录制工具类
 */
class VideoRecorder {
  constructor(mediaStream, options = {}) {
    this.mediaStream = mediaStream;
    this.options = {
      mimeType: 'video/webm;codecs=vp8,opus',
      videoBitsPerSecond: 1000000,
      timeslice: 1000,
      ...options
    };
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.isRecording = false;
  }

  /**
   * 开始录制
   * @returns {Promise<boolean>} 是否成功开始录制
   */
  start() {
    try {
      this.mediaRecorder = new MediaRecorder(this.mediaStream, {
        mimeType: this.options.mimeType,
        videoBitsPerSecond: this.options.videoBitsPerSecond
      });

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.recordedChunks.push(event.data);
        }
      };

      this.mediaRecorder.start(this.options.timeslice);
      this.isRecording = true;
      console.log('视频录制已开始');
      return true;
    } catch (error) {
      console.error('开始视频录制失败:', error);
      return false;
    }
  }

  /**
   * 停止录制
   * @returns {Promise<Blob>} 录制的视频blob
   */
  stop() {
    return new Promise((resolve) => {
      if (this.mediaRecorder && this.isRecording) {
        this.mediaRecorder.onstop = () => {
          this.isRecording = false;
          const videoBlob = new Blob(this.recordedChunks, { type: this.options.mimeType });
          resolve(videoBlob);
        };
        this.mediaRecorder.stop();
      } else {
        resolve(null);
      }
    });
  }

  /**
   * 暂停录制
   */
  pause() {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.pause();
    }
  }

  /**
   * 恢复录制
   */
  resume() {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.resume();
    }
  }

  /**
   * 获取录制的视频blob
   * @returns {Blob} 视频blob
   */
  getVideoBlob() {
    return new Blob(this.recordedChunks, { type: this.options.mimeType });
  }

  /**
   * 清空录制的数据
   */
  clear() {
    this.recordedChunks = [];
  }
}

export { VideoWebSocketSender, VideoRecorder }; 