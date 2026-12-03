import { StrictMode } from "react";
import { createRoot } from 'react-dom/client'
// import { RRD2 } from "./RRD2 ";
import { App_usememo } from "./App_usermemo";
import './index.css'
import { App_router } from "./App_router";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {< App_router/>}
    {< App_usememo />}
  </StrictMode>
)