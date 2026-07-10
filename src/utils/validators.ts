// 验证菲律宾手机号格式（11位，0开头，纯数字）
export const validatePhone = (phone: string): { valid: boolean; error?: string } => {
  if (!phone) return { valid: false, error: '请输入电话号码' };
  if (!/^\d{11}$/.test(phone)) return { valid: false, error: '电话号码必须是11位数字' };
  if (!phone.startsWith('0')) return { valid: false, error: '电话号码必须以0开头' };
  return { valid: true };
};
