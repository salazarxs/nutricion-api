export interface Ingredient {
  readonly id: number;
  name: string;
  brand?: string;
  calories?: number;
  proteines?: number;
  carbohydrates?: number;
  totalFats?: number;
  fibers?: number;
  isLiquid: boolean;
  isPublic: boolean;
  userId: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
