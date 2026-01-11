export type TCars = {
  id: number
  make: string
  model: string
  year: number
  color: string
  fuelType: string
  transmission: string
  engineSize: string
  fuelEfficiency: string
  power: string
  price: number
  mileage: number
  description: string
  driveTrain: string
  images: string[]
  owner: {
    name: string
    email: string
    phone: string
  }
}
