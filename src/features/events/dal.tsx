import { db, prisma } from "@/src/lib/prisma";
import { getSession, verifySession } from "@/src/lib/session";
import { cache } from "react";
import { getCurrentUser } from "../users/dal";


export async function getEventGallery(id: string) {
  const event = await prisma.event.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      googlePhotosLink: true,
      publicPhotos: {
        select: {
          id: true,
          imgUrl: true,
        },
        orderBy: {
          id: "desc",
        },
      },
    },
  });

  return event;
}
export type EventGallery = Awaited<ReturnType<typeof getEventGallery>>;

export async function getAllEvents({ includeParticipants = false } = {}) {

  const session = await getSession();

  const eventsPromise = db.orm.public.Event
    .select('id', 'title', 'imgUrl', 'dateStart', 'dateEnd', 'location', 'type', 'description', 'isFeatured')
    .include('registrations', (reg) =>
      reg.where({ userId: session?.userId ?? "" }).select('id')
    )
    .orderBy((p) => p.dateStart.asc())
    .all();

  const countsPromise = includeParticipants
    ? db.orm.public.Event
      .select('id')
      .include('registrations', (reg) => reg.count())
      .all()
    : Promise.resolve(null);


  const [eventsData, countsData] = await Promise.all([eventsPromise, countsPromise]);

  const countMap = new Map<string, number>();
  if (countsData) {
    countsData.forEach((item: any) => {
      countMap.set(item.id, item.registrations); // stores the total count
    });
  }

  // 4. Map and return the combined data
  return eventsData.map(event => ({
    id: event.id,
    title: event.title,
    imgUrl: event.imgUrl,
    description: event.description,
    dateStart: event.dateStart ? new Date(event.dateStart) : null,
    dateEnd: event.dateEnd ? new Date(event.dateEnd) : null,
    location: event.location,
    type: event.type,
    isFeatured: event.isFeatured,
    isParticipant: Boolean(session?.userId && event.registrations.length > 0),
    participantCount: includeParticipants ? (countMap.get(event.id) || 0) : undefined,
  }));
}


export type EventItem = Awaited<ReturnType<typeof getAllEvents>>[number];

export async function getEventsWithPhotos() {
  return await prisma.event.findMany({
    select: {
      id: true,
      title: true,
      dateStart: true,
      googlePhotosLink: true,
      publicPhotos: {
        select: {
          id: true,
          imgUrl: true,
        },
        orderBy: {
          id: "desc",
        },
      },
    },
    where: {
      publicPhotos: {
        some: {},
      },
    },
    orderBy: {
      dateStart: "desc",
    },
  });
}

export type EventsPhotos = Awaited<ReturnType<typeof getEventsWithPhotos>>[number];


// GET EVENT BY ID
export const getEventById = cache(async (eventId: string) => {
  const event = await prisma.event.findUnique({
    where: {
      id: eventId,
    },
  });
  return event;
});



//GET FEATURED EVENT
export const getFeaturedEvent = cache(async () => {
  const result = await db.orm.public.Event
    .select('id')
    .where({ isFeatured: true })
    .first();
  if (!result) {
    return null;
  }
  return getEventById(result.id);
})
export type FeaturedEventCard = Awaited<ReturnType<typeof getFeaturedEvent>>;

// GET EVENT AND PARTICIPANTS
export const getEventWithParticipationStatus = cache(async (eventId: string) => {
  if (!eventId) return null;
  const session = await verifySession();
  const userId = session?.userId;

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: {
      registrations: {
        include: {
          user: {
            select: { id: true, name: true, lastname: true }
          }
        }
      },
      _count: { select: { registrations: true } }
    }
  });

  if (!event) return null;

  const userRegistration = event.registrations.find(reg => reg.userId === userId) || null;
  const isParticipant = !!userRegistration;

  return {
    ...event,
    isParticipant,
    userDistance: userRegistration?.distance || null,
    userMeals: userRegistration?.meals || [],
    userAccommodations: userRegistration?.accommodations || [],
    carpooling: userRegistration?.carpooling || false,
    participantCount: event._count.registrations
  };
});

export type getEventWithParticipationStatusType = NonNullable<Awaited<ReturnType<typeof getEventWithParticipationStatus>>>;


export async function getEventsCountCurrentYear(): Promise<number> {
  const currentYear = new Date().getFullYear();
  const startOfYear = new Date(currentYear, 0, 1);
  const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59);

  const count = await prisma.event.count({
    where: {
      dateStart: {
        gte: startOfYear,
        lte: endOfYear,
      },
    },
  });

  return count;
}

export type ParticipantItem = {
  id: string;
  distance: string | null;
  meals: string[];
  accommodations: string[];
  carpooling: boolean;
  user: { id: string; name: string; lastname: string };
};

export async function getEventParticipants(eventId: string) {

  const currentUser = await getCurrentUser();
  if (!currentUser) return { success: false as const, data: [] };

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    select: {
      registrations: {
        select: {
          id: true,
          distance: true,
          meals: true,
          accommodations: true,
          carpooling: true,
          user: { select: { id: true, name: true, lastname: true } },
        },
        orderBy: { user: { lastname: "asc" } },
      },
    },
  });

  return { success: true as const, data: event?.registrations ?? [] };
}


export async function getEventParticipantsForExport(eventId: string) {
  const currentUser = await getCurrentUser();
  if (currentUser?.role !== "ADMIN") return null;

  return prisma.event.findUnique({
    where: { id: eventId },
    select: {
      title: true,
      registrations: {
        include: {
          user: { select: { name: true, lastname: true, email: true, phone: true } },
        },
      },
    },
  });
}