import type { RootState } from "../../../../app/providers/store/store";
import { usersAdapter } from "./userSlice";

export const userSelectors = usersAdapter.getSelectors<RootState>(
  (state) => state.users
);
