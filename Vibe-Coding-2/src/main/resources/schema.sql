-- The database schema of FT-DT. The backend runs this script at every start,
-- before anything else uses the database. Every statement must therefore succeed
-- on an empty database as well as on one that already holds data, and no
-- statement may remove anything. Later changes of a table are added as
-- ALTER TABLE ... ADD COLUMN IF NOT EXISTS.

-- SRS Table 5.1, MachineSnapshot. It holds machine data only, nothing personal.
CREATE TABLE IF NOT EXISTS machine_snapshot (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    machine_name       VARCHAR(32)                 NOT NULL,
    state              VARCHAR(16)                 NOT NULL,
    -- Arrival time of the latest message applied to the twin, to the nanosecond.
    snapshot_timestamp TIMESTAMP(9) WITH TIME ZONE NOT NULL,
    -- The attributes of the machine's type (SRS Table 3.1) as a JSON object.
    attributes         VARCHAR(4000)               NOT NULL
);

CREATE INDEX IF NOT EXISTS machine_snapshot_latest ON machine_snapshot (machine_name, id);

-- SRS Table 5.1, SimulationRun. Stored when the run starts; the end and the results
-- are added when it ends, so they stay empty for a run that was never ended. Values
-- that Table 5.1 computes when shown have no column. Runs are never removed.
CREATE TABLE IF NOT EXISTS simulation_run (
    id                          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name                        VARCHAR(64)                 NOT NULL,
    time_created                TIMESTAMP(9) WITH TIME ZONE NOT NULL,
    time_ended                  TIMESTAMP(9) WITH TIME ZONE,
    -- Real duration in milliseconds.
    duration_ms                 BIGINT,
    -- The parameter vector of SRS OPT-3, in its order: g, then these multipliers.
    param_generation_interval   DECIMAL(4, 1)               NOT NULL,
    param_sorting_line_01       DECIMAL(4, 1)               NOT NULL,
    param_conveyor_belt_01      DECIMAL(4, 1)               NOT NULL,
    param_vacuum_gripper_01     DECIMAL(4, 1)               NOT NULL,
    param_vacuum_gripper_02     DECIMAL(4, 1)               NOT NULL,
    param_multi_processing_01   DECIMAL(4, 1)               NOT NULL,
    param_high_bay_01           DECIMAL(4, 1)               NOT NULL,
    expected_packages           BIGINT,
    generated_packages          BIGINT,
    estimated_throughput        BIGINT,
    real_throughput             DOUBLE PRECISION,
    estimated_time_per_package  BIGINT,
    real_time_per_package       DOUBLE PRECISION,
    -- The series are JSON arrays.
    packages_per_hour           CHARACTER LARGE OBJECT,
    total_energy_wh             DOUBLE PRECISION,
    energy_per_hour_wh          CHARACTER LARGE OBJECT,
    energy_per_minute_wh        CHARACTER LARGE OBJECT
);

-- SRS Table 5.1, SimulationParameters: exactly one for each run.
CREATE TABLE IF NOT EXISTS simulation_parameters (
    run_id                      BIGINT        NOT NULL PRIMARY KEY REFERENCES simulation_run (id),
    simulation_days             INT           NOT NULL,
    simulation_hours            INT           NOT NULL,
    simulation_minutes          INT           NOT NULL,
    speed_multiplier            INT           NOT NULL,
    package_generation_interval DECIMAL(4, 1) NOT NULL,
    -- A JSON object with the multiplier of each machine.
    machine_power_multipliers   VARCHAR(1000) NOT NULL
);

-- SRS Table 5.1, MachineResult: six for each ended run.
CREATE TABLE IF NOT EXISTS machine_result (
    run_id              BIGINT           NOT NULL REFERENCES simulation_run (id),
    machine_name        VARCHAR(32)      NOT NULL,
    energy_wh           DOUBLE PRECISION NOT NULL,
    overheating_counter INT              NOT NULL,
    processed_steps     BIGINT           NOT NULL,
    PRIMARY KEY (run_id, machine_name)
);

-- One for each generated package of an ended run (PLAN.md I-15). Times are
-- simulated microseconds; a package still in the line has no completion time.
CREATE TABLE IF NOT EXISTS run_package (
    run_id           BIGINT     NOT NULL REFERENCES simulation_run (id),
    package_id       INT        NOT NULL,
    colour           VARCHAR(8) NOT NULL,
    created_micros   BIGINT     NOT NULL,
    completed_micros BIGINT,
    PRIMARY KEY (run_id, package_id)
);

-- Holds all that is totalled of a run's records, so that this reads the index only and
-- not each record: a run of 365 days has half a million, and its view needs the totals
-- (PER-5). On a database made before, the first start builds it.
CREATE INDEX IF NOT EXISTS run_package_totals
    ON run_package (run_id, colour, created_micros, completed_micros);
