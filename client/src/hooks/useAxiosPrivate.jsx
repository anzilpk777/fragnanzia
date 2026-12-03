import { useEffect } from "react";
import useAuth from "./useAuth";
import { axiosPrivate } from "../Axios";
import { genericError } from "../utils/genericError";


const useAxiosPrivate = () => {
    const { auth } = useAuth();

    useEffect(() => {
        axiosPrivate.interceptors.request.use(
            config => {
                if (config.data instanceof FormData) {
                    config.headers["Content-Type"] = "multipart/form-data";
                  } else {
                    config.headers["Content-Type"] = "application/json";
                  }

                if (!config.headers['Authorization']) {
                    config.headers['Authorization'] = auth?.accessToken;
                }

                

                return config;
            },
            error => {
                return Promise.reject(error)
            }
        );

        axiosPrivate.interceptors.response.use(
            response => {
                return response
            },
           async error => {

            genericError(error)

                
                return Promise.reject(error)
            }
        );
    }, [auth])

    return axiosPrivate
}

export default useAxiosPrivate;
