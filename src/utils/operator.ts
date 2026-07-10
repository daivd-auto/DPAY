// 菲律宾运营商号段识别（前端本地版，与后端 app/utils/operator.py 保持一致）
// 编码：0=GLOBE（含 TM/GOMO）, 1=SMART（含 TNT/Sun）, 3=DITO
import type { OperatorCode } from '@/types';

const GLOBE: OperatorCode = '0';
const SMART: OperatorCode = '1';
const DITO: OperatorCode = '3';

// 前 4 位号段 → 运营商编码
const PREFIX_TO_OPERATOR: Record<string, OperatorCode> = {};
const register = (code: OperatorCode, prefixes: string[]) =>
  prefixes.forEach((p) => (PREFIX_TO_OPERATOR[p] = code));

register(GLOBE, [
  '0904', '0905', '0906', '0915', '0916', '0917', '0926', '0927',
  '0935', '0936', '0937', '0945', '0953', '0954', '0955', '0956',
  '0957', '0965', '0966', '0967', '0975', '0976', '0977', '0978',
  '0979', '0995', '0996', '0997',
]);

register(SMART, [
  '0907', '0908', '0909', '0910', '0911', '0912', '0913', '0914',
  '0918', '0919', '0920', '0921', '0928', '0929', '0930', '0938',
  '0939', '0946', '0947', '0948', '0949', '0950', '0951', '0958',
  '0959', '0960', '0961', '0963', '0964', '0968', '0969', '0970',
  '0989', '0998', '0999',
  '0922', '0923', '0924', '0925', '0931', '0932', '0933', '0934',
  '0940', '0941', '0942', '0943', '0944',
]);

register(DITO, ['0895', '0896', '0897', '0898', '0991', '0992', '0993', '0994']);

// 根据手机号本地识别运营商，识别不到返回 null
export const detectOperator = (phone: string): OperatorCode | null =>
  PREFIX_TO_OPERATOR[phone.slice(0, 4)] ?? null;
