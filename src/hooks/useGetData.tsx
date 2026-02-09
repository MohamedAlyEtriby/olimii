import axios, { AxiosError } from "axios";
import { useQuery } from "@tanstack/react-query";

type VoicesType = {
  id: string;
  name: string;
  tag: string;
  language: string;
};

type Prompt = {
  id: string;
  name: string;
  description: string;
};

type LanguageTypes = {
  id: string;
  name: string;
  code: string;
};

type Model = {
  id: string;
  name: string;
  description: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const useGetData = () => {
  const languagesQuery = useQuery<LanguageTypes[], AxiosError>({
    queryKey: ["languages"],
    queryFn: async () => {
      const { data } = await axios.get(`${BASE_URL}/languages`);
      return data;
    },
  });

  const voicesQuery = useQuery<VoicesType[], AxiosError>({
    queryKey: ["voices"],
    queryFn: async () => {
      const { data } = await axios.get(`${BASE_URL}/voices`);
      return data;
    },
  });

  const promptsQuery = useQuery<Prompt[], AxiosError>({
    queryKey: ["prompts"],
    queryFn: async () => {
      const { data } = await axios.get(`${BASE_URL}/prompts`);
      return data;
    },
  });

  const modelsQuery = useQuery<Model[], AxiosError>({
    queryKey: ["models"],
    queryFn: async () => {
      const { data } = await axios.get(`${BASE_URL}/models`);
      return data;
    },
  });

  return {
    languages: {
      data: languagesQuery.data,
      isLoading: languagesQuery.isLoading,
      error: languagesQuery.error,
    },
    voices: {
      data: voicesQuery.data,
      isLoading: voicesQuery.isLoading,
      error: voicesQuery.error,
    },
    prompts: {
      data: promptsQuery.data,
      isLoading: promptsQuery.isLoading,
      isError: !!promptsQuery.error,
      error: promptsQuery.error,
    },
    models: {
      data: modelsQuery.data,
      isLoading: modelsQuery.isLoading,
      isError: !!modelsQuery.error,
      error: modelsQuery.error,
    },
  };
};
