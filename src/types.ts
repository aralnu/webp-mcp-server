export interface ConvertImageInput {
  inputPath: string;
  outputDir: string;
  sizes?: number[];
  quality?: number;
  effort?: number;
}

export interface GeneratedFile {
  path: string;
  width: number;
  size: number;
}

export interface ConversionResult {
  originalWidth: number;
  originalHeight: number;
  files: GeneratedFile[];
}
