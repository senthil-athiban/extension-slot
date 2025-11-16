import { useEffect, useRef } from "react";
import useAssignedExtensions from "./useAssignedExtensions";
import { registerExtensionSlot, updateExtensionSlot } from "../store";

const useExtensionSlot = (
    moduleName: string,
    slotName: string,
    state?: Record<string | number | symbol, unknown>
) => {
     const isInitialRender = useRef(true);

    useEffect(() => {
        registerExtensionSlot(slotName, moduleName, state);
        isInitialRender.current = false;
    },[]);

    useEffect(() => {
        if(!isInitialRender.current) {
            updateExtensionSlot(slotName, state ?? {});
        }
    },[slotName, state])

    const extensions = useAssignedExtensions(slotName);
    return {
        extensions
    }
}

export default useExtensionSlot;