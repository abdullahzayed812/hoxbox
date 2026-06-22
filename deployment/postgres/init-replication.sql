-- PostgreSQL Replication Setup Script
-- Run on PRIMARY node

-- Create replication role
CREATE ROLE replicator WITH REPLICATION PASSWORD 'repl_pass_2024' LOGIN;

-- Create replication slots for each replica
SELECT * FROM pg_create_physical_replication_slot('replica_1_slot');
SELECT * FROM pg_create_physical_replication_slot('replica_2_slot');

-- Check replication status
SELECT slot_name, slot_type, active FROM pg_replication_slots;
