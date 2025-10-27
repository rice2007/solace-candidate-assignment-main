import {advocateData} from "@/db/seed/advocates";
import db from "@/db";
import {advocates} from "@/db/schema";
import {ilike, or} from "drizzle-orm";

/*
  Advocate Service manages retrieval of Advocate data from the database.
 */
export class AdvocateService {
  static async getAdvocates() {
    const data = advocateData;
    return Response.json({ data });
  }

  static async getAdvocatesByPage(pageOffset: number) {
    const data = advocateData.slice(pageOffset, pageOffset + 100);

    // const data = await db.select().from(advocates).limit(100).offset(pageOffset);
    return Response.json({ data });
  }

  //Mock of full table search using ORM in tandem with a search button from the UI
  static async getAdvocatesFullSearch(searchTerm: string) {
    const data = advocateData;

    // commented to avoid errors
    /*const data = await db.select()
      .from(advocates)
      .where(
        or(
          searchTerm ? ilike(advocates.firstName, searchTerm) : undefined,
          searchTerm ? ilike(advocates.lastName, searchTerm) : undefined,
          searchTerm ? ilike(advocates.city, searchTerm) : undefined,
          searchTerm ? ilike(advocates.degree, searchTerm) : undefined,
          searchTerm ? ilike(advocates.specialties, searchTerm) : undefined,
          searchTerm ? ilike(advocates.yearsOfExperience, searchTerm) : undefined,
          searchTerm ? ilike(advocates.phoneNumber, searchTerm) : undefined,
        )
      );*/

    return Response.json({ data });
  }
}