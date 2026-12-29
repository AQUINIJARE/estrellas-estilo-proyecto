function StatusMessages({ type = 'info', message }) {
  if (!message) return null;

  const classMap = {
    loading: 'loading-msg',
    error: 'error-msg',
    success: 'success-msg',
    info: 'info-msg',
  };

  return (
    <p className={classMap[type] || 'info-msg'} role="status">
      {message}
    </p>
  );
}

export default StatusMessages;