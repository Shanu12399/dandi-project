-- Create APIs table
CREATE TABLE IF NOT EXISTS apis (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  method VARCHAR(10) NOT NULL CHECK (method IN ('GET', 'POST', 'PUT', 'PATCH', 'DELETE')),
  endpoint TEXT NOT NULL,
  description TEXT,
  usage INTEGER DEFAULT 0,
  key TEXT NOT NULL,
  user_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on user_id for faster queries
CREATE INDEX IF NOT EXISTS idx_apis_user_id ON apis(user_id);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_apis_created_at ON apis(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE apis ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for now (you can restrict this later)
-- For authenticated users only, use: auth.uid() = user_id
CREATE POLICY "Allow all operations" ON apis
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_apis_updated_at
  BEFORE UPDATE ON apis
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
