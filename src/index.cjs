'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestBuildingRegisterCho: { path: "/rest/req_building_register_cho", method: "POST" },
	getBuildingRegisterCho: { path: "/rest/get_building_register_cho", method: "POST" },
};

/** 건축물대장 초본 발급 접수 요청 */
function requestBuildingRegisterCho(input, options) {
	return request(OPS.requestBuildingRegisterCho, input, options);
}

/** 건축물대장 초본 발급 접수 결과 조회 */
function getBuildingRegisterCho(input, options) {
	return request(OPS.getBuildingRegisterCho, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBuildingRegisterCho(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBuildingRegisterCho({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestBuildingRegisterCho: bind(requestBuildingRegisterCho),
		getBuildingRegisterCho: bind(getBuildingRegisterCho),
		waitForBuildingRegisterCho: function (id, options) { return waitForBuildingRegisterCho(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestBuildingRegisterCho;
module.exports.default = requestBuildingRegisterCho;
Object.assign(module.exports, { requestBuildingRegisterCho, getBuildingRegisterCho, waitForBuildingRegisterCho, createClient, ApickError });
