-- The FT-DT database schema. It runs at every start, before anything else uses the database, so every
-- statement must be safe to run again on existing data: create only what is missing, and extend
-- existing tables with ADD COLUMN IF NOT EXISTS. Stored data is never removed.

-- One snapshot of a live twin (SRS Table 5.1, MachineSnapshot).
CREATE TABLE IF NOT EXISTS machine_snapshot (
    id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    machine_name   CHARACTER VARYING(64) NOT NULL,
    state          CHARACTER VARYING(16) NOT NULL,
    -- Nanoseconds: Java's clock is finer than the default of microseconds.
    twin_timestamp TIMESTAMP(9) WITH TIME ZONE,
    -- The attributes of the machine's type as a JSON object.
    attributes     CHARACTER VARYING NOT NULL
);

-- In the order the latest snapshot of a machine is looked up.
CREATE INDEX IF NOT EXISTS machine_snapshot_latest ON machine_snapshot (machine_name, id DESC);

-- A simulation run (SRS Table 5.1, SimulationRun). It is inserted when the run starts; the result
-- columns stay empty until it ends, and for a run that was interrupted. Completed packages, packages
-- per colour, average lead time and energy per package have no column: they follow from run_package.
CREATE TABLE IF NOT EXISTS simulation_run (
    id                         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    -- "Run <id>", set in the transaction that creates the row, once the ID is known.
    name                       CHARACTER VARYING(64),
    time_created               TIMESTAMP(9) WITH TIME ZONE NOT NULL,
    time_ended                 TIMESTAMP(9) WITH TIME ZONE,
    -- Real time, not simulated.
    duration_ms                BIGINT,
    -- The parameter vector of OPT-3 step 2, in its order, which is not the process order.
    vector_g                   DECIMAL(3, 1) NOT NULL,
    vector_sorting_line_01     DECIMAL(3, 1) NOT NULL,
    vector_conveyor_belt_01    DECIMAL(3, 1) NOT NULL,
    vector_vacuum_gripper_01   DECIMAL(3, 1) NOT NULL,
    vector_vacuum_gripper_02   DECIMAL(3, 1) NOT NULL,
    vector_multi_processing_01 DECIMAL(3, 1) NOT NULL,
    vector_high_bay_01         DECIMAL(3, 1) NOT NULL,
    expected_packages          BIGINT,
    generated_packages         INTEGER,
    estimated_throughput       BIGINT,
    real_throughput            DOUBLE PRECISION,
    estimated_time_per_package BIGINT,
    real_time_per_package      DOUBLE PRECISION,
    -- The three series as JSON arrays.
    packages_per_hour          CHARACTER VARYING,
    total_energy               DOUBLE PRECISION,
    hourly_energy              CHARACTER VARYING,
    minute_energy              CHARACTER VARYING
);

-- The parameters of a run as they were given (SRS Table 5.1, SimulationParameters).
CREATE TABLE IF NOT EXISTS simulation_parameters (
    run_id                      BIGINT PRIMARY KEY REFERENCES simulation_run (id),
    simulation_days             INTEGER NOT NULL,
    simulation_hours            INTEGER NOT NULL,
    simulation_minutes          INTEGER NOT NULL,
    speed_multiplier            INTEGER NOT NULL,
    package_generation_interval DECIMAL(3, 1) NOT NULL,
    -- A JSON object with one multiplier for each machine.
    machine_power_multipliers   CHARACTER VARYING NOT NULL
);

-- What a run gave for one machine (SRS Table 5.1, MachineResult). Energy in Wh.
CREATE TABLE IF NOT EXISTS machine_result (
    run_id              BIGINT NOT NULL REFERENCES simulation_run (id),
    machine_name        CHARACTER VARYING(64) NOT NULL,
    energy              DOUBLE PRECISION NOT NULL,
    overheating_counter INTEGER NOT NULL,
    processed_steps     INTEGER NOT NULL,
    PRIMARY KEY (run_id, machine_name)
);

-- One package generated in a run; times are simulated, in microseconds from the start of the run.
CREATE TABLE IF NOT EXISTS run_package (
    run_id              BIGINT NOT NULL REFERENCES simulation_run (id),
    package_id          INTEGER NOT NULL,
    colour              CHARACTER VARYING(8) NOT NULL,
    created_at_micros   BIGINT NOT NULL,
    completed_at_micros BIGINT,
    PRIMARY KEY (run_id, package_id)
);

-- The run view adds up the packages of a run each time (completed, per colour, lead time). With every
-- column it needs in the index, the largest run is added up in half the time (PER-5). On a database that
-- has runs already, the index is built once, at the next start.
CREATE INDEX IF NOT EXISTS run_package_totals
    ON run_package (run_id, colour, completed_at_micros, created_at_micros);
