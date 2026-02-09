export type TModeBuilds = 'development' | 'production';

export type devServer = {
  port?: number;
  open?: boolean;
  hot?: boolean;
} | null