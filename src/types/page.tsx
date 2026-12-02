
export type DynamicPageProps<T extends Record<string, string> = { id: string }> = {
    params: Promise<T>;
    searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};