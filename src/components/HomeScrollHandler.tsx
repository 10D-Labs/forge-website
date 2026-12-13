"use client";

import { useEffect } from "react";

const HomeScrollHandler = () => {
  useEffect(() => {
    if (window.location.hash === "#waitlist") {
      window.location.replace("/download");
    }
  }, []);

  return null;
};

export default HomeScrollHandler;
