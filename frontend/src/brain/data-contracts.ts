/**
 * GenerateRequest
 * Request model for AI generation
 */
export interface GenerateRequest {
  /** Tool Id */
  tool_id: string;
  /** Input Text */
  input_text: string;
  /** Context */
  context?: string | null;
  /** Tone */
  tone?: string | null;
  /**
   * Variations
   * @default 3
   */
  variations?: number;
  /** Word Count */
  word_count?: number | null;
}

/**
 * GenerateResponse
 * Response model for AI generation
 */
export interface GenerateResponse {
  /** Tool Id */
  tool_id: string;
  /** Variations */
  variations: string[];
  /** Model Used */
  model_used: string;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** HealthResponse */
export interface HealthResponse {
  /** Status */
  status: string;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
}

export type CheckHealthData = HealthResponse;

export type GenerateContentData = GenerateResponse;

export type GenerateContentError = HTTPValidationError;

export type ListToolsData = any;
