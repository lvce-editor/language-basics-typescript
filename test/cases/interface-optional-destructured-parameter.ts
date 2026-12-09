interface Devcontainer {
	readonly start: ({ timeout }?: DevcontainerOptions) => Promise<void>;
	readonly stop: ({ timeout }?: DevcontainerOptions) => Promise<void>;
	readonly getTmpDir: ({ scheme }?: FileSystemTmpDirOptions) => Promise<string>;
	readonly stopAll: () => Promise<void>;
}
