import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";

interface AgentResponse {
  success: string;
  callId: string;
  agentId: string;
  status: string;
}

interface PropsTypes {
  agentId: number;
  saveAgent: () => void;
  firstName: string;
  lastName: string;
  gender: string;
  phoneNumber: string;
  setAgentId: React.Dispatch<React.SetStateAction<number>>;
}

export const useAgentCall = ({
  agentId,
  saveAgent,
  firstName,
  lastName,
  gender,
  phoneNumber,
  setAgentId,
}: PropsTypes) => {
  const callAgent = async () => {
    try {
      let response;
      if (!agentId) {
        await saveAgent();
      } else {
        response = await axios.post<AgentResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/agents/${agentId}/test-call`,
          //   payload,
          {
            firstName,
            lastName,
            gender,
            phoneNumber,
          },
        );
        toast.success("Successfully created a call!");
      }
      console.log("Saved agent:", response?.data);
    } catch (err) {
      const error =
        (err as AxiosError<any>).response?.data?.message ||
        "Failed to save agent";
      alert(error);
    }
  };
  return { callAgent };
};
