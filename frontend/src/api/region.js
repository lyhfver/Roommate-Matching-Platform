import request from '@/utils/request'

/** 省市区三级树 */
export const getRegionTree = () => request.get('/regions/tree')
