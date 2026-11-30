import type { ComponentType } from 'react';
import type { MDXProps } from 'mdx/types';
import RecordingPipeline from '../../content/writing/inside-a-recording-pipeline.mdx';

export const mdxArticles: Record<string, ComponentType<MDXProps>> = {
  'inside-a-recording-pipeline': RecordingPipeline,
};
