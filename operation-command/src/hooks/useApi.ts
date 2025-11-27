import { useApiTypes } from "@/types/packingSlip.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import type { AxiosError, AxiosResponse } from "axios";
import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";

export const axiosInstance = axios.create({
  ...HeaderConfig(),
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

export const useApi = <TResponse, TRequest>({
  url,
  config,
  method,
  body,
  skip,
  onSuccess,
  onError,
  mappingFunction,
}: useApiTypes<TResponse, TRequest>) => {
  const [data, setData] = useState<TResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<AxiosError | null>(null);
  const [controller, setController] = useState<AbortController | null>(null);

  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);


  const fetchData = useCallback(
    async (bodyMutation?: TRequest) => {
      try {
        const controller = new AbortController();
        setController(controller);
        setLoading(true);
        const response = (await axiosInstance[method](
          url,
          body || bodyMutation,
          {
            ...config,
            signal: controller.signal,
          }
        )) as AxiosResponse<TResponse>;
        const data = response.data;
        setData(mappingFunction ? mappingFunction(data) : data);
        onSuccess && onSuccess(data);
        return Promise.resolve(data);
      } catch (error) {
        setError(error as AxiosError<TResponse>);
        onError && onError(error as AxiosError<TResponse>);
        return Promise.reject(error);
      } finally {
        setLoading(false);
      }
    },
    [url, config, method, body, skip, onSuccess, onError]
  );

  useEffect(() => {

    if(skip) {
      return;
    }

    if (method === "get") {
      fetchData();
    }

    return () => {
      if (controller) {
        controller.abort();
      }
    };
  }, [url, skip, method]);

  const payload = {
    data,
    loading,
    error,
    refetch: fetchData,
    setData,
  };

  return payload;
};
