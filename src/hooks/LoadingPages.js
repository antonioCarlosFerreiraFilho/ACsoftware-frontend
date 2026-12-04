import { useEffect, useState } from "react";

const useLoadingPages = () => {
  const [isLoadingVisible, setIsLoadingVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return isLoadingVisible;
};

export default useLoadingPages;
