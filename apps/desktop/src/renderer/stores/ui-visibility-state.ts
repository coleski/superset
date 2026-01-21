import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface UiVisibilityState {
	showWorkspacesButton: boolean;
	setShowWorkspacesButton: (show: boolean) => void;
}

export const useUiVisibilityStore = create<UiVisibilityState>()(
	devtools(
		persist(
			(set) => ({
				showWorkspacesButton: true,

				setShowWorkspacesButton: (show) => {
					set({ showWorkspacesButton: show });
				},
			}),
			{
				name: "ui-visibility-store",
				version: 1,
			},
		),
		{ name: "UiVisibilityStore" },
	),
);

export const useShowWorkspacesButton = () =>
	useUiVisibilityStore((state) => state.showWorkspacesButton);
export const useSetShowWorkspacesButton = () =>
	useUiVisibilityStore((state) => state.setShowWorkspacesButton);
