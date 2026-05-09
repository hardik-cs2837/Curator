import { initializeApp } from "firebase/app";

import {
  initializeAuth,
  indexedDBLocalPersistence,
  browserPopupRedirectResolver,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

import { Capacitor } from "@capacitor/core";

const firebaseConfig = {
  apiKey: "AIzaSyA_iKe1a-WQVJpTqZaTCoQyM6aem4MFIIM",
  authDomain: "curator-hardik.firebaseapp.com",
  projectId: "curator-hardik",
  storageBucket: "curator-hardik.firebasestorage.app",
  messagingSenderId: "1008849104806",
  appId: "1:1008849104806:web:32ef53699d24f0dc602967",
};

const app = initializeApp(firebaseConfig);

export const isNative = Capacitor.isNativePlatform();

export const auth = initializeAuth(app, {
  persistence: indexedDBLocalPersistence,
  popupRedirectResolver: browserPopupRedirectResolver,
});

export const db = getFirestore(app);