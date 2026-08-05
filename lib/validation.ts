import { z } from "zod";
import { isSupportedFormat, isSupportedQuality } from "@/constants/formats";
import { isApprovedMediaUrl } from "@/lib/utils";

export const metadataRequestSchema = z.object({
  url: z
    .string()
    .min(1, "URL is required")
    .max(2048, "URL is too long")
    .refine(isApprovedMediaUrl, "This source isn't supported"),
});

export const convertRequestSchema = z
  .object({
    url: z
      .string()
      .min(1, "URL is required")
      .max(2048, "URL is too long")
      .refine(isApprovedMediaUrl, "This source isn't supported"),
    format: z.string().refine(isSupportedFormat, "Unsupported format"),
    quality: z.string().max(16),
  })
  .refine((data) => isSupportedQuality(data.format, data.quality), {
    message: "Unsupported quality for the selected format",
    path: ["quality"],
  });

export type MetadataRequest = z.infer<typeof metadataRequestSchema>;
export type ConvertRequest = z.infer<typeof convertRequestSchema>;
