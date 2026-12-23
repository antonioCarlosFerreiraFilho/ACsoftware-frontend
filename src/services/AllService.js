import { api, requestConfig } from "../utils/config";

// BannerService
const BannerService = async () => {
  const config = requestConfig("GET");

  try {
    const res = await fetch(api + "/banner", config)
      .then((res) => res.json())
      .catch((err) => err);

    return res;
  } catch (err) {
    console.log(err);
  }
};

// CarouselService
const CarouselService = async () => {
  const config = requestConfig("GET");

  try {
    const res = await fetch(api + "/CarouselService", config)
      .then((res) => res.json())
      .catch((err) => err);

    return res;
  } catch (err) {
    console.log(err);
  }
};

// CarouselBestService
const CarouselBestService = async () => {
  const config = requestConfig("GET");

  try {
    const res = await fetch(api + "/CarouselBestService", config)
      .then((res) => res.json())
      .catch((err) => err);

    return res;
  } catch (err) {
    console.log(err);
  }
};

// CorouselBestService
const CorouselBestService = async () => {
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

// FooterLastedPosts
const FooterLastedPosts = async () => {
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

// CardsServices
const CardsServices = async () => {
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

// PostsLasted
const PostsLasted = async () => {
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

// CategoriesServices
const CategoriesServices = async () => {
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

const AllService = {
  BannerService,
  CarouselService,
  CarouselBestService,
};

export default AllService;
