import { AgentFormData } from "@/components/types/agentFormType";
import axios, { AxiosError } from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

interface AgentResponse extends AgentFormData {
  id: string;
}
export const useAgentSave = (payload: AgentFormData) => {
  const [agentId, setAgentId] = useState<number>(0);
  const saveAgent = async () => {
    try {
      let response;
      if (!agentId) {
        response = await axios.post<AgentResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/agents`,
          payload,
        );
        setAgentId(+response.data.id);
        toast.success("Successfully created an agent!");
      } else {
        response = await axios.put<AgentResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/agents/${agentId}`,
          payload,
        );
        toast.success("Successfully Updated an agent!");
      }
      console.log("Saved agent:", response.data);
    } catch (err) {
      const error =
        (err as AxiosError<any>).response?.data?.message ||
        "Failed to save agent";
      alert(error);
    }
  };
  return { saveAgent, agentId, setAgentId };
};
