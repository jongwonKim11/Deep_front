import axios from "axios";
import type { AxiosRequestConfig } from "node_modules/axios/index.d.cts"
import { useCallback, useEffect, useReducer, useRef } from "react"

type State<T> = {
  loading: boolean;
  data: T | null;
  error: string | null;
};

type Action<T> =
  | { type: 'FETCH_INIT' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_FAILURE'; payload: string };

const axiosReducer = <T>(state: State<T>, action: Action<T>) => {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { loading: false, data: action.payload, error: null };
    case 'FETCH_FAILURE':
      return { loading: false, data: null, error: action.payload };
    default:
      return state;
  };
}

interface axiosProps {
  url: string,
  options?: AxiosRequestConfig,
  dependencies: any[]
}

const useAxiosReducer = <T>({url, options = {}, dependencies = []}: axiosProps) => {
  const didRun = useRef(false);
  
  const [state, dispatch] = useReducer(axiosReducer<T>, {
    loading: false, data: null, error: null
  });

  const fetchData = useCallback(async () => {
    dispatch({type: 'FETCH_INIT'});

    try {
      const response = await axios({url, ...options});
      dispatch({type: 'FETCH_SUCCESS', payload: response.data});
    } catch (error) {
      dispatch({
        type: 'FETCH_FAILURE', 
        payload: axios.isAxiosError(error) ? error.message : 'Unknown error'
      });
    }
  }, [url, JSON.stringify(options)]);

  useEffect(() => {
    if (!didRun.current) {
      didRun.current = true;
      fetchData();
    }
  }, [fetchData, ...dependencies])

  return {...state, refetch: fetchData};
}

export default useAxiosReducer