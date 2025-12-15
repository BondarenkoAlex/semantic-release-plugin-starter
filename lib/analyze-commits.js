import {isEmpty} from "./utils";

export const analyzeCommits = async (pluginConfig, context) => {
    const {commits, logger, options} = context;

    if (isEmpty(commits)) {
        logger.warn("No commits found. Skipping plugin.");
        return;
    }

    /* Add your commits analysis code here */

    const valid = true; // or false

    if (valid) {
        logger.success("Commits validated successfully!");
    } else {
        logger.error("Commits validation failed!");
    }
}
