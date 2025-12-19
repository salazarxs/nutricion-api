export interface User {
  readonly id: number;
  email: string;
  password: string;
  bornDate?: Date;
  height?: number;
  weight?: number;
  totalCalories?: number;

  weightTypeId?: number;
  heightTypeId?: number;
  genreId?: number;
  activityTypeId?: number;
  targetTypeId?: number;

  readonly createdAt: Date;
  readonly updatedAt: Date;
}
