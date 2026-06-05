import pool from '../config/database';

export interface Vinyl {
  id: string;
  share_code: string;
  user_name: string;
  playlist_name: string;
  cover_image_url: string | null;
  stickers: Array<{
    type: 'stars' | 'stamp' | 'psiloveu' | 'ribbon';
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  }>;
  generated_image_url: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateVinylData {
  share_code: string;
  user_name: string;
  playlist_name: string;
  cover_image_url: string | null;
  stickers: Vinyl['stickers'];
  generated_image_url: string | null;
}

export class VinylModel {
  /**
   * Create a new vinyl record
   */
  static async create(data: CreateVinylData): Promise<Vinyl> {
    const query = `
      INSERT INTO vinyls (
        share_code, 
        user_name, 
        playlist_name, 
        cover_image_url, 
        stickers, 
        generated_image_url
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const values = [
      data.share_code,
      data.user_name,
      data.playlist_name,
      data.cover_image_url,
      JSON.stringify(data.stickers),
      data.generated_image_url,
    ];

    const result = await pool.query(query, values);
    return this.mapRowToVinyl(result.rows[0]);
  }

  /**
   * Find vinyl by share code
   */
  static async findByShareCode(shareCode: string): Promise<Vinyl | null> {
    const query = 'SELECT * FROM vinyls WHERE share_code = $1';
    const result = await pool.query(query, [shareCode]);

    if (result.rows.length === 0) {
      return null;
    }

    return this.mapRowToVinyl(result.rows[0]);
  }

  /**
   * Find vinyl by ID
   */
  static async findById(id: string): Promise<Vinyl | null> {
    const query = 'SELECT * FROM vinyls WHERE id = $1';
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return null;
    }

    return this.mapRowToVinyl(result.rows[0]);
  }

  /**
   * Update vinyl
   */
  static async update(id: string, data: Partial<CreateVinylData>): Promise<Vinyl | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.user_name !== undefined) {
      fields.push(`user_name = $${paramCount++}`);
      values.push(data.user_name);
    }

    if (data.playlist_name !== undefined) {
      fields.push(`playlist_name = $${paramCount++}`);
      values.push(data.playlist_name);
    }

    if (data.cover_image_url !== undefined) {
      fields.push(`cover_image_url = $${paramCount++}`);
      values.push(data.cover_image_url);
    }

    if (data.stickers !== undefined) {
      fields.push(`stickers = $${paramCount++}`);
      values.push(JSON.stringify(data.stickers));
    }

    if (data.generated_image_url !== undefined) {
      fields.push(`generated_image_url = $${paramCount++}`);
      values.push(data.generated_image_url);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);
    const query = `
      UPDATE vinyls 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return null;
    }

    return this.mapRowToVinyl(result.rows[0]);
  }

  /**
   * Delete vinyl
   */
  static async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM vinyls WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  /**
   * Check if share code exists
   */
  static async shareCodeExists(shareCode: string): Promise<boolean> {
    const query = 'SELECT 1 FROM vinyls WHERE share_code = $1';
    const result = await pool.query(query, [shareCode]);
    return result.rows.length > 0;
  }

  /**
   * Get recent vinyls (for future features)
   */
  static async getRecent(limit: number = 10): Promise<Vinyl[]> {
    const query = `
      SELECT * FROM vinyls 
      ORDER BY created_at DESC 
      LIMIT $1
    `;
    const result = await pool.query(query, [limit]);
    return result.rows.map(row => this.mapRowToVinyl(row));
  }

  /**
   * Map database row to Vinyl object
   */
  private static mapRowToVinyl(row: any): Vinyl {
    return {
      id: row.id,
      share_code: row.share_code,
      user_name: row.user_name,
      playlist_name: row.playlist_name,
      cover_image_url: row.cover_image_url,
      stickers: typeof row.stickers === 'string' ? JSON.parse(row.stickers) : row.stickers,
      generated_image_url: row.generated_image_url,
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  }
}

// Made with Bob
