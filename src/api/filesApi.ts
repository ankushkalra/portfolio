import { useMutation } from "@tanstack/react-query";
import { getApiBaseUrl } from "../config/api";
import { authFetch } from "../utils/authFetch";

const API_BASE_URL = getApiBaseUrl();

const uploadFile = async (file: File) => {
  const url = `${API_BASE_URL}/upload`;

  const formData = new FormData();
  formData.append("file", file);

  const response = await authFetch(url, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(
      `Failed to upload files: ${response.status} ${response.statusText}`
    );
  }

  const result = response.json();
  return result;
};

export const downloadResume = async () => {
  const url = `${API_BASE_URL}/resume`;

  const response = await authFetch(url, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(
      `Failed to download resume: ${response.status} ${response.statusText}`
    );
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);

  const mode = "inline";
  if (mode === "inline") {
    window.open(objectUrl, "_blank", "noopener noreferrer");
  } else {
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "Ankush_Kalra_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  // Free memory after browser starts reading the URL
  setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000);
};

export const useUploadFiles = () => {
  return useMutation({
    mutationFn: ({ file }: { file: File }) => uploadFile(file),
  });
};
