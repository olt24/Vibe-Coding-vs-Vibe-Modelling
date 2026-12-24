-- Runs at every start. The in-memory database can outlive one application context in the same JVM,
-- so tables are dropped first and the script always yields the initial data.

DROP TABLE IF EXISTS global_stats;

CREATE TABLE global_stats (
    id                       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    health_score             INT              NOT NULL,
    total_co2_emissions      DOUBLE PRECISION NOT NULL,
    total_energy_consumption DOUBLE PRECISION NOT NULL
);

INSERT INTO global_stats (health_score, total_co2_emissions, total_energy_consumption)
VALUES (-1, 0, 0);

-- All monitored machines of every type (SRS Table 5.1). The backend fills it at start.
DROP TABLE IF EXISTS monitoring_machine;

CREATE TABLE monitoring_machine (
    id                        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    machine_id                VARCHAR(100)     NOT NULL UNIQUE,
    line_index                INT              NOT NULL,
    registration_index        INT              NOT NULL,
    name                      VARCHAR(100)     NOT NULL,
    display_name              VARCHAR(200)     NOT NULL,
    mqtt_topic                VARCHAR(500)     NOT NULL UNIQUE,
    machine_state             VARCHAR(30)      NOT NULL,
    temperature               DOUBLE PRECISION NOT NULL,
    rpm                       INT              NOT NULL,
    co2_per_event             DOUBLE PRECISION NOT NULL,
    electricity_kwh_per_event DOUBLE PRECISION NOT NULL,
    last_maintenance          VARCHAR(20)      NOT NULL,
    maintenance_due           VARCHAR(20)      NOT NULL,
    -- Attributes of single machine types (SRS Table 3.1); null for the other types.
    conveyor_running          BOOLEAN,
    compressor_running        BOOLEAN,
    act_red_ejector           BOOLEAN,
    act_vertical_up           BOOLEAN,
    act_vertical_down         BOOLEAN,
    act_rot_right             BOOLEAN,
    act_rot_left              BOOLEAN,
    act_arm_out               BOOLEAN,
    act_arm_in                BOOLEAN,
    compressor_on             BOOLEAN,
    valve                     BOOLEAN,
    rotation                  DOUBLE PRECISION,
    height                    INT,
    gripper_forward           INT,
    belt_forward              BOOLEAN,
    act_oven_inward           BOOLEAN,
    sens_oven                 BOOLEAN,
    oven_light                BOOLEAN,
    act_gripper_to_oven       BOOLEAN,
    sens_turntable_pos_vacuum BOOLEAN,
    act_rot_clockwise         BOOLEAN,
    sens_turntable_pos_saw    BOOLEAN,
    act_saw                   BOOLEAN,
    conveyor_forward          BOOLEAN,
    compressor                BOOLEAN,
    act_down                  BOOLEAN,
    act_up                    BOOLEAN,
    act_cantilever_forward    BOOLEAN,
    act_cantilever_backward   BOOLEAN
);

-- Simulation runs (SRS Table 5.1). Runs are never deleted while the backend runs.
DROP TABLE IF EXISTS sim_machine_result;
DROP TABLE IF EXISTS sim_machine;
DROP TABLE IF EXISTS simulation;
DROP TABLE IF EXISTS sim_config;

CREATE TABLE sim_config (
    id                            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    speed_modifier                INT              NOT NULL,
    error_chance                  DOUBLE PRECISION NOT NULL,
    non_recoverable_error_chance  DOUBLE PRECISION NOT NULL,
    max_retries_per_package       INT              NOT NULL,
    error_recovery_time_ms        BIGINT           NOT NULL,
    random_seed                   INT              NOT NULL,
    red_packages_count            INT              NOT NULL,
    blue_packages_count           INT              NOT NULL,
    package_order                 VARCHAR(20)      NOT NULL,
    verbose_log                   BOOLEAN          NOT NULL,
    -- Only in the copies of the slots.
    process_name                  VARCHAR(40)
);

CREATE TABLE simulation (
    simulation_id     BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name              VARCHAR      NOT NULL,
    run_state         VARCHAR(10)  NOT NULL,
    failure_reason    VARCHAR,
    full_simulation   BOOLEAN      NOT NULL,
    machine_keys      VARCHAR      NOT NULL,
    start_time        VARCHAR(30)  NOT NULL,
    duration          BIGINT       NOT NULL,
    total_consumption BIGINT       NOT NULL,
    avg_consumption   BIGINT       NOT NULL,
    count_machines    INT          NOT NULL,
    config_id         BIGINT       NOT NULL REFERENCES sim_config (id)
);

-- All slots of every type; the internal attributes of other types are null.
CREATE TABLE sim_machine (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    simulation_id      BIGINT      NOT NULL REFERENCES simulation (simulation_id),
    line_index         INT         NOT NULL,
    slot_key           VARCHAR(20) NOT NULL,
    name               VARCHAR(20) NOT NULL,
    current_state      VARCHAR(30) NOT NULL,
    running            BOOLEAN     NOT NULL,
    config_id          BIGINT      NOT NULL REFERENCES sim_config (id),
    -- The lines of the log window, separated by line breaks.
    action_log         VARCHAR     DEFAULT '' NOT NULL,
    item_grabbed       BOOLEAN,
    oven_light         BOOLEAN,
    item_in_oven       BOOLEAN,
    saw_running        BOOLEAN,
    turntable_position VARCHAR(10),
    item_on_cantilever BOOLEAN,
    crane_position     VARCHAR(10),
    stored_items       INT
);

CREATE TABLE sim_machine_result (
    sim_machine_result_id    BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    sim_machine_id           BIGINT           NOT NULL UNIQUE REFERENCES sim_machine (id),
    machine_name             VARCHAR(20)      NOT NULL,
    processed_packages_count INT              NOT NULL,
    error_count              INT              NOT NULL,
    downtime_ms              BIGINT           NOT NULL,
    simulated_duration_ms    BIGINT           NOT NULL,
    real_duration_ms         BIGINT           NOT NULL,
    duration                 BIGINT           NOT NULL,
    consumption              BIGINT           NOT NULL,
    throughput               DOUBLE PRECISION NOT NULL
);

-- Maintenance schedules (SRS Table 5.1).
DROP TABLE IF EXISTS schedule;

CREATE TABLE schedule (
    id                   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    description          VARCHAR     NOT NULL,
    machine              VARCHAR(20) NOT NULL,
    duration             INT         NOT NULL,
    duration_unit        VARCHAR(10) NOT NULL,
    repeat_every         INT         NOT NULL,
    repeat_unit          VARCHAR(10) NOT NULL,
    start_time           TIMESTAMP   NOT NULL,
    exact_time_specified BOOLEAN     NOT NULL,
    apply_to_monitoring  BOOLEAN     NOT NULL
);
