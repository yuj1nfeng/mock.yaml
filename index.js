import { Mockjs } from 'mockjs-extend';
import YML from 'js-yaml';
import fs from 'node:fs/promises';

/**
 * 从 YAML 文件生成模拟数据
 * @param {string} filepath - YAML 文件路径
 * @returns {Promise<Object>} 生成的模拟数据对象
 * @throws {Error} 当文件不存在、YAML 解析错误或模板无效时抛出错误
 * @example 基本用法
 * ```javascript
 * const data = await mockFromYaml('./data.mock.yaml');
 * console.log(data);
 * ```
 * @example 带选项的用法
 * ```javascript
 * const data = await mockFromYaml('./data.mock.yaml', {
 *   mockOptions: {
 *     timeout: 1000 // Mock.js 超时配置
 *   }
 * });
 * console.log(data);
 * ```
 * @example YAML 文件格式
 * ```yaml
 * inboundNumber: IN@string("number", 8)
 * productId: '@id'
 * productName: '@ctitle(4, 8)产品'
 * productCode: PRO@string("number", 6)
 * warehouseId: '@id'
 * warehouseName: '@ctitle(4, 8)仓库'
 * inboundQuantity: '@integer(1, 1000)'
 * inboundDate: '@date("yyyy-MM-dd")'
 * supplierId: '@id'
 * supplierName: '@ctitle(4, 8)公司'
 * inboundType: '@pick(["采购入库", "退货入库", "调拨入库", "其他入库"])'
 * responsiblePerson: '@cname'
 * remarks: '@csentence(10, 20)'
 * inboundId: '@id'
 * ```
 */
export default async function (filepath) {
    try {
        // 检查文件是否存在
        await fs.access(filepath);

        const content = await fs.readFile(filepath, 'utf-8');
        const template = YML.load(content);

        if (!template || typeof template !== 'object') {
            throw new Error('Invalid YAML template: must be an object');
        }

        const data = Mockjs.mock(template);
        return data;
    } catch (error) {
        if (error.code === 'ENOENT') {
            throw new Error(`File not found: ${filepath}`);
        } else if (error instanceof YML.YAMLException) {
            throw new Error(`YAML parsing error: ${error.message}`);
        }
        throw error;
    }
}
