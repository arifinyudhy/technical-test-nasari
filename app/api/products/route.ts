import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts, searchProductsByMerek, createProduct } from '@/lib/database';

// GET - Get all products or search by merek
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const merek = searchParams.get('merek');
    
    let products;
    if (merek) {
      products = searchProductsByMerek(merek);
    } else {
      products = getAllProducts();
    }
    
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST - Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { merek, jenis, stok, harga, keterangan } = body;
    
    // Validation
    if (!merek || !jenis || stok === undefined || harga === undefined) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    const id = createProduct({
      merek,
      jenis,
      stok: parseInt(stok),
      harga: parseFloat(harga),
      keterangan: keterangan || ''
    });
    
    return NextResponse.json({ success: true, data: { id } }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
