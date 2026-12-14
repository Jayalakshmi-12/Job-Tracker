import { useEffect, useState } from 'react';
import { api, getErrorMessage } from '../services/api';

function useApplications(status = '') {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [canRetryLoad, setCanRetryLoad] = useState(false);
  const [success, setSuccess] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadApplications() {
      setLoading(true);
      setError('');
      setCanRetryLoad(false);
      try {
        const results = await api.getApplications(
          { status: status || undefined, search: search || undefined },
          { signal: controller.signal }
        );
        setApplications(results);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError));
          setCanRetryLoad(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadApplications();
    return () => controller.abort();
  }, [status, search, reload]);

  async function createApplication(values) {
    setError('');
    setSuccess('');
    try {
      await api.createApplication(values);
      setSuccess('Application added.');
      setReload((value) => value + 1);
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setCanRetryLoad(false);
      return false;
    }
  }

  async function updateApplication(id, values) {
    setError('');
    setSuccess('');
    try {
      await api.updateApplication(id, values);
      setSuccess('Application updated.');
      setReload((value) => value + 1);
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setCanRetryLoad(false);
      return false;
    }
  }

  async function deleteApplication(id) {
    setError('');
    setSuccess('');
    try {
      await api.deleteApplication(id);
      setSuccess('Application deleted.');
      setReload((value) => value + 1);
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setCanRetryLoad(false);
      return false;
    }
  }

  function retryLoad() {
    setReload((value) => value + 1);
  }

  function clearFeedback() {
    setError('');
    setCanRetryLoad(false);
    setSuccess('');
  }

  return {
    applications,
    canRetryLoad,
    clearFeedback,
    createApplication,
    deleteApplication,
    error,
    loading,
    retryLoad,
    search,
    setSearch,
    success,
    updateApplication,
  };
}

export default useApplications;
