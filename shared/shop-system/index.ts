/**
 * HOXBOX Shop System - Main Export
 */

export * from './types/shop.types';
export { ShopAPI } from './services/ShopAPI';
export { ShopProvider, useShop } from './components/ShopProvider';
export * from './components/ShopComponents';

const ShopSystem = {
  version: '1.0.0'
};

export default ShopSystem;