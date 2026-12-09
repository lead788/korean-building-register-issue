export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestBuildingRegisterChoInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 건물 소재지. 시도·시군구를 뺀 도로명과 건물번호(본번). 예: 세종대로 110 */
	address: string;
	/** 주소 구분. 01 도로명, 02 지번. 기본 도로명 */
	addrSe?: string;
	/** 건축물 구분. 지상(0)·지하(1)·공중(2). 기본 지상 */
	ground?: string;
	/** 부번. 없으면 0 */
	bubun?: string;
	/** 동 코드(동 목록 조회 결과). 예: 01 */
	dngNo?: string;
	/** 동명. 예: 101동 */
	dngNm?: string;
	/** 호명. 예: 1001호 */
	hoNm?: string;
	/** 대장 구분. 일반(단독주택·다가구) 또는 집합(아파트·연립·다세대·오피스텔) */
	ledgerSe: string;
	/** 대장 종류(대장 구분이 일반일 때). 총괄·일반·다가구 */
	kind?: string;
	/** 대장 종류(대장 구분이 집합일 때). 총괄·표제부·전유부·임대형기숙사 */
	part?: string;
	/** 수령방법. 예: 0533|온라인발급(본인출력) */
	receive?: string;
}
/** 건축물대장 초본 발급 접수 요청 */
export function requestBuildingRegisterCho(input: RequestBuildingRegisterChoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBuildingRegisterChoInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 건축물대장 초본 발급 접수 결과 조회 */
export function getBuildingRegisterCho(input: GetBuildingRegisterChoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForBuildingRegisterCho(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestBuildingRegisterCho(input: RequestBuildingRegisterChoInput, options?: ApickOptions): Promise<ApickResponse>;
	getBuildingRegisterCho(input: GetBuildingRegisterChoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForBuildingRegisterCho(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestBuildingRegisterCho;
export default main;
