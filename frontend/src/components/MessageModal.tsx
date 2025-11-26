import React from 'react';

interface SectionProps {
  error?: string;
  onClose?: () => void;
  type?: 'error' | 'warning' | 'success';
}

const Section: React.FC<SectionProps> = ({
                                                            error,
                                                            onClose,
                                                            type = 'error'
                                                          }) => {
  if (!error) return null;

  return <div className={`message-display ${type}`}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{fontWeight: 'bold'}}>
          {type === 'success' ? '✅ Erfolg' : type === 'warning' ? '⚠️ Warnung' : '❌ Fehler'}
        </span>
      {onClose && (
        <button onClick={onClose}>
          ×
        </button>
      )}
    </div>
    <p style={{margin: '8px 0 0 0', whiteSpace: 'pre-wrap'}}>{error}</p>
  </div>
};


interface ModalProps {
  error: string|undefined;
  success: string|undefined;
  clearMessages: () => void;
}

export const Modal = ({
                        error,
                        success,
                        clearMessages,
                      }: ModalProps) => {

  return (
    <div className={`modal ${error || success ? 'active' : ''}`}>
      {/* Error Anzeige */}
      {error ? <Section
        error={error}
        onClose={clearMessages}
        type="error"
      /> : null}

      {/* Success Anzeige */}
      {success ? <Section
        error={success}
        onClose={clearMessages}
        type="success"
      /> : null}
    </div>
  )
}