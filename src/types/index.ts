export type SpotCategory =
  | "Hill & Nature"
  | "Beach"
  | "Historical"
  | "Waterfall"
  | "Tea Garden"
  | "Forest & Wildlife";

export type Division =
  | "Sylhet"
  | "Chattogram"
  | "Dhaka"
  | "Khulna"
  | "Rajshahi"
  | "Rangpur"
  | "Barishal"
  | "Mymensingh";

export interface IUserPublic {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  photoURL?: string;
  createdAt: string;
}

export interface ISpot {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: SpotCategory;
  division: Division;
  district: string;
  entryFee: number;
  bestTimeToVisit: string;
  howToReach?: string;
  whereToStay?: string;
  images: string[];
  avgRating: number;
  reviewCount: number;
  createdBy: {
    id: string;
    name: string;
  };
  createdAt: string;
}

export interface IReview {
  id: string;
  spotId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
}
