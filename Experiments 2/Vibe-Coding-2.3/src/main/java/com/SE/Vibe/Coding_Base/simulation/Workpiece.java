package com.SE.Vibe.Coding_Base.simulation;

/** A workpiece of the batch; the number never changes, also when the batch is shuffled. */
public record Workpiece(int number, Colour colour) {
}
