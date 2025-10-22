export const useApi = (url: string, options: any = {}) => {
    return useFetch(url, {
      baseURL: '', 
      ...options
    })
  }
  