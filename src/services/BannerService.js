import { api, requestConfig } from "../utils/config";

// Banner
const showBanner = async () => {
  const config = requestConfig("GET");

  try {
    const res = await fetch(api, config)
      .then((res) => res.json())
      .catch((err) => err);

    return res;
  } catch (err) {
    console.log(err);
  }
};

const bannerService = {
  showBanner,
};

export default bannerService;
