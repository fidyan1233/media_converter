export type ConverterStatus =
  | "idle"
  | "fetching"
  | "ready"
  | "converting"
  | "completed"
  | "error";

export interface MediaMetadata {
  title: string;
  thumbnail: string;
  duration: string;
}

export interface ConvertOptions {
  url: string;
  format: string;
  quality: string;
}

export interface ConversionResult {
  downloadUrl: string;
  fileName: string;
  format: string;
  quality: string;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody;
