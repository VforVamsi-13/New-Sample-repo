
import { InventoryItem, IdentifiedFood, WarrantyAsset, WasteRecord, MealPlanDay, FamilyProfile } from '../types';

/**
 * DB Service: Simulates a MySQL/Backend integration.
 * In a real-world scenario, these methods would perform fetch calls to a 
 * REST or GraphQL API backed by a MySQL database.
 */

const SIMULATED_DELAY = 400;

export const dbService = {
  // Inventory
  async getInventory(email: string): Promise<InventoryItem[]> {
    await new Promise(r => setTimeout(r, SIMULATED_DELAY));
    const data = localStorage.getItem(`db_inventory_${email}`);
    return data ? JSON.parse(data) : [];
  },
  async saveInventory(email: string, items: InventoryItem[]): Promise<void> {
    localStorage.setItem(`db_inventory_${email}`, JSON.stringify(items));
  },

  // Food Monitor
  async getFoodMonitor(email: string): Promise<IdentifiedFood[]> {
    const data = localStorage.getItem(`db_food_${email}`);
    return data ? JSON.parse(data) : [];
  },
  async saveFoodMonitor(email: string, foods: IdentifiedFood[]): Promise<void> {
    localStorage.setItem(`db_food_${email}`, JSON.stringify(foods));
  },

  // Asset Vault
  async getAssetVault(email: string): Promise<WarrantyAsset[]> {
    const data = localStorage.getItem(`db_vault_${email}`);
    return data ? JSON.parse(data) : [];
  },
  async saveAssetVault(email: string, assets: WarrantyAsset[]): Promise<void> {
    localStorage.setItem(`db_vault_${email}`, JSON.stringify(assets));
  },

  // Waste History
  async getWasteHistory(email: string): Promise<WasteRecord[]> {
    const data = localStorage.getItem(`db_waste_${email}`);
    return data ? JSON.parse(data) : [];
  },
  async saveWasteHistory(email: string, waste: WasteRecord[]): Promise<void> {
    localStorage.setItem(`db_waste_${email}`, JSON.stringify(waste));
  },

  // Meal Plan
  async getMealPlan(email: string): Promise<MealPlanDay[]> {
    const data = localStorage.getItem(`db_mealplan_${email}`);
    return data ? JSON.parse(data) : [];
  },
  async saveMealPlan(email: string, plan: MealPlanDay[]): Promise<void> {
    localStorage.setItem(`db_mealplan_${email}`, JSON.stringify(plan));
  },

  // Profile
  async getProfile(email: string): Promise<FamilyProfile | null> {
    const data = localStorage.getItem(`db_profile_${email}`);
    return data ? JSON.parse(data) : null;
  },
  async saveProfile(email: string, profile: FamilyProfile): Promise<void> {
    localStorage.setItem(`db_profile_${email}`, JSON.stringify(profile));
  }
};
