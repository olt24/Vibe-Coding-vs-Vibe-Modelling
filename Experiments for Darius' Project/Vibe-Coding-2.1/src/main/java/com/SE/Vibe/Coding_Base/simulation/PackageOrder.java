package com.SE.Vibe.Coding_Base.simulation;

/** Order of the workpieces in a batch (SRS Table 3.3). */
public enum PackageOrder {
	/** All red ones first, then the blue ones. */
	COLOR_SORTED,
	/** Shuffled with the seed of the run. */
	RANDOM
}
