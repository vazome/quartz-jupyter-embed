import { QuartzTransformerPlugin } from '@quartz-community/types';

interface Options {
    /** Where downloaded notebooks are cached. Relative to the Quartz root. */
    cacheDir: string;
    /** Fetch notebooks over the network. Disable for fully offline builds. */
    downloadFromGitHub: boolean;
    /** Abort a notebook download after this many milliseconds. */
    downloadTimeout: number;
}
declare const NotebookEmbedding: QuartzTransformerPlugin<Partial<Options>>;

export { NotebookEmbedding, NotebookEmbedding as default };
