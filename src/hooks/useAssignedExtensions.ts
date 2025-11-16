import { getExtensionStore } from "../store";
import { AssignedExtension } from "../types";

const useAssignedExtensions = (slotName: string): Array<AssignedExtension> => {
    const extensionStore = getExtensionStore();
    const assignedExtensions = extensionStore.getState().slots[slotName]?.assignedExtensions || [];
    return assignedExtensions;
}

export default useAssignedExtensions;