import { memo } from 'react'

import { Button } from './Button'
import { Modal } from './Modal'

type ConfirmDialogProps = {
  confirmLabel?: string
  description: string
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
  title: string
}

function ConfirmDialogComponent({
  confirmLabel = 'Confirm',
  description,
  isOpen,
  onCancel,
  onConfirm,
  title,
}: ConfirmDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title}>
      <p className="text-sm text-slate-600">{description}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button onClick={onCancel} variant="secondary">
          Cancel
        </Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  )
}

export const ConfirmDialog = memo(ConfirmDialogComponent)
