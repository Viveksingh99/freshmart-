import { Request } from 'express';

export const getParam = (req: Request, key: string): string => {
  const value = req.params[key];
  return Array.isArray(value) ? value[0] : value;
};

export const getQuery = (req: Request, key: string): string | undefined => {
  const value = req.query[key];
  if (Array.isArray(value)) return value[0] as string;
  return value as string | undefined;
};
