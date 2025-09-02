/*
  # Initial Database Schema for AI DevOps Platform

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `name` (text)
      - `role` (text)
      - `avatar_url` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `agents`
      - `id` (uuid, primary key)
      - `name` (text)
      - `role` (text)
      - `efficiency` (integer)
      - `status` (text: online, offline, busy)
      - `current_task` (text)
      - `completed_tasks` (integer)
      - `skills` (text array)
      - `last_active` (timestamp)
      - `created_at` (timestamp)
    
    - `projects`
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text)
      - `status` (text: active, completed, paused)
      - `progress` (integer)
      - `owner_id` (uuid, references auth.users)
      - `created_at` (timestamp)
      - `estimated_completion` (timestamp)
    
    - `tasks`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `priority` (text: low, medium, high, critical)
      - `status` (text: pending, in-progress, completed, failed)
      - `assigned_agent_id` (uuid, references agents)
      - `project_id` (uuid, references projects)
      - `owner_id` (uuid, references auth.users)
      - `created_at` (timestamp)
      - `due_date` (timestamp)
    
    - `pipeline_stages`
      - `id` (uuid, primary key)
      - `name` (text)
      - `status` (text: completed, in-progress, pending, failed)
      - `progress` (integer)
      - `assigned_agent_id` (uuid, references agents)
      - `project_id` (uuid, references projects)
      - `estimated_time` (text)
      - `description` (text)
      - `order_index` (integer)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Public read access for agents table
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  name text NOT NULL,
  role text DEFAULT 'Developer',
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create agents table
CREATE TABLE IF NOT EXISTS agents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  efficiency integer DEFAULT 90,
  status text DEFAULT 'online' CHECK (status IN ('online', 'offline', 'busy')),
  current_task text DEFAULT '',
  completed_tasks integer DEFAULT 0,
  skills text[] DEFAULT '{}',
  last_active timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  progress integer DEFAULT 0,
  owner_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  estimated_completion timestamptz
);

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed', 'failed')),
  assigned_agent_id uuid REFERENCES agents(id),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  owner_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  due_date timestamptz
);

-- Create pipeline_stages table
CREATE TABLE IF NOT EXISTS pipeline_stages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('completed', 'in-progress', 'pending', 'failed')),
  progress integer DEFAULT 0,
  assigned_agent_id uuid REFERENCES agents(id),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  estimated_time text DEFAULT '',
  description text DEFAULT '',
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE pipeline_stages ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Agents policies (public read access for authenticated users)
CREATE POLICY "Authenticated users can view agents"
  ON agents FOR SELECT
  TO authenticated
  USING (true);

-- Projects policies
CREATE POLICY "Users can view own projects"
  ON projects FOR SELECT
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert own projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update own projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete own projects"
  ON projects FOR DELETE
  TO authenticated
  USING (auth.uid() = owner_id);

-- Tasks policies
CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert own tasks"
  ON tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE
  TO authenticated
  USING (auth.uid() = owner_id);

-- Pipeline stages policies
CREATE POLICY "Users can view pipeline stages for own projects"
  ON pipeline_stages FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = pipeline_stages.project_id 
      AND projects.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert pipeline stages for own projects"
  ON pipeline_stages FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = pipeline_stages.project_id 
      AND projects.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update pipeline stages for own projects"
  ON pipeline_stages FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = pipeline_stages.project_id 
      AND projects.owner_id = auth.uid()
    )
  );

-- Insert sample agents
INSERT INTO agents (name, role, efficiency, status, current_task, completed_tasks, skills) VALUES
  ('Alex', 'Senior Developer', 94, 'busy', 'Code Generation', 134, '{"React", "TypeScript", "Node.js"}'),
  ('Sarah', 'Code Reviewer', 96, 'busy', 'Code Review', 101, '{"Code Quality", "Best Practices", "Security"}'),
  ('Mike', 'QA Engineer', 92, 'online', 'Unit Testing', 85, '{"Unit Testing", "E2E Testing", "Security Audits"}'),
  ('Emma', 'DevOps Engineer', 89, 'online', 'Build & Deploy', 73, '{"CI/CD", "Docker", "AWS"}'),
  ('David', 'System Monitor', 97, 'online', 'Health Check', 156, '{"Monitoring", "Analytics", "Performance"}')
ON CONFLICT DO NOTHING;