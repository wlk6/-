// src/assets/utils/normalizeResumeData.js

export function normalizeResumeData(rawData) {
  // 1. 如果外层只有一个key且是姓名，自动提升
  let data = rawData;
  const keys = Object.keys(rawData || {});
  if (keys.length === 1 && typeof rawData[keys[0]] === 'object') {
    data = { 姓名: keys[0], ...rawData[keys[0]] };
  }

  function flatten(obj, res = {}) {
    const FIELD_ALIASES = {
      '姓名': ['姓名', 'name'],
      '年龄': ['年龄', 'age'],
      '性别': ['性别', 'gender'],
      '手机': ['手机', '电话', 'mobile', 'phone'],
      '邮箱': ['邮箱', 'email'],
      '意向岗位': ['意向岗位', '目标岗位', '求职岗位'],
      '期望行业': ['期望行业', '目标行业'],
      '薪资要求': ['薪资要求', '期望薪资'],
      '经验': ['经验', '工作年限'],
      '技能': ['技能', '技能特长', '专业技能'],
      '编程语言': ['编程语言'],
      '框架': ['框架'],
      '证书': ['证书', '技能证书'],
      '专业能力': ['专业能力'],
      '核心优势': ['核心优势'],
      '工作经历': ['工作经历', '工作经验', '职业经历'],
      '教育经历': ['教育经历'],
      '学历': ['学历'],
      '项目经历': ['项目经历', '项目经验'],
      '综合素质': ['综合素质'],
      '语言能力': ['语言能力'],
      '自我评价': ['自我评价', '个人评价'],
      '项目业绩': ['项目业绩'],
    };
    for (const [key, value] of Object.entries(obj)) {
      let stdKey = null;
      for (const [k, aliases] of Object.entries(FIELD_ALIASES)) {
        if (aliases.includes(key)) {
          stdKey = k;
          break;
        }
      }
      if (!stdKey) stdKey = key;
      if (Array.isArray(value)) {
        if (!Array.isArray(res[stdKey])) res[stdKey] = [];
        value.forEach(item => {
          if (typeof item === 'object' && item !== null) {
            const flatItem = flatten(item, {});
            if (Object.keys(flatItem).length > 0) res[stdKey].push(flatItem);
          } else {
            res[stdKey].push(item);
          }
        });
      } else if (typeof value === 'object' && value !== null) {
        const flat = flatten(value, {});
        if (!res[stdKey]) res[stdKey] = flat;
        else if (typeof res[stdKey] === 'object' && !Array.isArray(res[stdKey])) {
          res[stdKey] = { ...res[stdKey], ...flat };
        }
      } else {
        res[stdKey] = value;
      }
    }
    return res;
  }

  function dedupArray(arr) {
    return Array.isArray(arr)
      ? arr.filter((item, idx, self) =>
          typeof item === 'object'
            ? self.findIndex(i => JSON.stringify(i) === JSON.stringify(item)) === idx
            : self.indexOf(item) === idx
        )
      : arr;
  }

  let normalized = flatten(data);

  // 3. 特殊处理：学历/教育经历
  if (normalized.教育经历 && Array.isArray(normalized.教育经历) && normalized.教育经历.length > 0) {
    const edu = normalized.教育经历[0];
    normalized.学历 = {
      学校: edu.学校 || edu.school || '',
      学位: edu.学位 || edu.degree || '',
      专业: edu.专业 || edu.major || '',
      时间: edu.时间 || '',
      核心课程: edu.核心课程 || [],
      ...(typeof edu === 'string' ? { 简介: edu } : {})
    };
  }
  // 4. 特殊处理：求职意向
  if (normalized.求职意向 && typeof normalized.求职意向 === 'object') {
    Object.assign(normalized, normalized.求职意向);
    delete normalized.求职意向;
  }
  // 4.1 特殊处理：自我评价内嵌字段提升到顶层并做字段名映射
  if (normalized.自我评价 && typeof normalized.自我评价 === 'object' && !Array.isArray(normalized.自我评价)) {
    Object.entries(normalized.自我评价).forEach(([k, v]) => {
      let stdKey = k;
      if (k === '项目业绩') stdKey = '项目经历';
      if (k === '技能证书') stdKey = '证书';
      if (k === '教育经历') stdKey = '学历';
      if (k === '工作经历' && typeof v === 'object' && !Array.isArray(v)) {
        v = [v];
      }
      if (k === '项目业绩' && Array.isArray(v)) {
        normalized[stdKey] = v;
        return;
      }
      if (typeof v === 'object' || typeof v === 'string') {
        normalized[stdKey] = v;
      }
    });
  }
  // 5. 兼容“工作经历”下嵌套“项目经历”
  if (normalized.工作经历 && Array.isArray(normalized.工作经历)) {
    let allProjects = [];
    normalized.工作经历.forEach(exp => {
      if (exp.项目经历 && Array.isArray(exp.项目经历)) {
        allProjects.push(...exp.项目经历);
      }
    });
    if (allProjects.length > 0) normalized.项目经历 = allProjects;
    const seen = new Set();
    normalized.工作经历 = normalized.工作经历.filter(exp => {
      const key = (exp.公司 || '') + '-' + (exp.职位 || '') + '-' + (exp.工作时间 || '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  // 6. 证书兼容
  if (normalized.技能证书 && Array.isArray(normalized.技能证书)) {
    normalized.证书 = normalized.技能证书.map(c => c.证书名称 || c.name || c);
    delete normalized.技能证书;
  }
  // 7. 对所有简历 section 去重并保证为数组
  ['工作经历', '项目经历', '专业能力', '核心优势', '综合素质', '证书', '技能'].forEach(key => {
    if (Array.isArray(normalized[key])) {
      normalized[key] = dedupArray(normalized[key]);
    }
    if (normalized[key] && !Array.isArray(normalized[key])) {
      normalized[key] = [normalized[key]];
    }
  });
  return normalized;
} 