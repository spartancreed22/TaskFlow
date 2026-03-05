"use client";

import { useCallback, useState } from "react";

interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: (() => void) | null;
}

interface UseConfirmDialogReturn {
  dialogState: ConfirmDialogState;
  openConfirm: (options: { title: string; description: string; onConfirm: () => void }) => void;
  closeConfirm: () => void;
  handleConfirm: () => void;
}

const initialState: ConfirmDialogState = {
  isOpen: false,
  title: "",
  description: "",
  onConfirm: null,
};

export function useConfirmDialog(): UseConfirmDialogReturn {
  const [dialogState, setDialogState] = useState<ConfirmDialogState>(initialState);

  const openConfirm = useCallback(
    (options: { title: string; description: string; onConfirm: () => void }) => {
      setDialogState({ isOpen: true, ...options });
    },
    [],
  );

  const closeConfirm = useCallback(() => {
    setDialogState(initialState);
  }, []);

  const handleConfirm = useCallback(() => {
    dialogState.onConfirm?.();
    closeConfirm();
  }, [dialogState, closeConfirm]);

  return { dialogState, openConfirm, closeConfirm, handleConfirm };
}
